#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("arbore.in");
int n, r, a[101][101], t[101];

void dfs(int x)
{
    for (int y = 1; y <= n; y++)
        if (a[x][y] == 1 && y != t[x])  // vecin, dar nu tatal lui x
        {
            t[y] = x;
            dfs(y);
        }
}

int main()
{
    int x, y;
    fin >> n >> r;                      // n, radacina, n-1 muchii
    for (int i = 1; i < n; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    t[r] = 0;
    dfs(r);
    for (int i = 1; i <= n; i++) cout << t[i] << " ";
    cout << "\n";
    return 0;
}
