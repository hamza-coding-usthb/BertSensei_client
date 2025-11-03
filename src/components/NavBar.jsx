import { Link as RouterLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useUser } from '../contexte/UserContext';
import { API_BASE_URL } from '../util.js';
import {
  Flex,
  Box,
  Spacer,
  Link,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Image,
} from '@chakra-ui/react';

export default function NavBar() {
  const { user, updateUser } = useUser();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      const url = `${API_BASE_URL}/auth/signout`;
      console.log(`[NavBar] Attempting to sign out via: ${url}`);
      const res = await fetch(url, {
        credentials: 'include',
      });
      console.log(`[NavBar] Received response with status: ${res.status} ${res.statusText}`);
      const data = await res.json();
      console.log('[NavBar] Response data:', data);
      toast.success(data.message || 'Signed out successfully');
      updateUser(null);
      navigate('/');
    } catch (error) {
      console.error('[NavBar] Sign out failed with error:', error);
      toast.error('Sign out failed. See console for details.');
    }
  };

  return (
    <Box as='nav' bg='red.50'>
      <Flex
        minWidth='max-content'
        alignItems='center'
        p='12px'
        maxW='7xl'
        m='0 auto'
      >
        <Box p='2'>
          <Link as={RouterLink} fontSize='lg' fontWeight='bold' to='/'>
            Taskly
          </Link>
        </Box>
        <Spacer />
        <Box>
          {user ? (
            <Menu>
              <MenuButton>
                <Image
                  boxSize='40px'
                  borderRadius='full'
                  src={user.avatar}
                  alt={user.username}
                />
              </MenuButton>
              <MenuList>
                <MenuItem as={RouterLink} to='/profile'>
                  Profile
                </MenuItem>
                <MenuItem as={RouterLink} to='/tasks'>
                  Tasks
                </MenuItem>
                <MenuItem onClick={handleSignOut}>Sign Out</MenuItem>
              </MenuList>
            </Menu>
          ) : (
            <Link as={RouterLink} to='/signin'>
              Sign In
            </Link>
          )}
        </Box>
      </Flex>
    </Box>
  );
}